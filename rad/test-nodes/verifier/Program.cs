using System.Text.Json;
using System.Text.Json.Serialization;

return await NodeVerifier.RunAsync(args);

internal static class NodeVerifier
{
    private const double EarthRadiusKm = 6371;
    private const double GridSpacingKm = 5;
    private const string AlgorithmVersion = "za-grid-5km-v1";

    private static readonly Boundary CanonicalBoundary = new()
    {
        NorthLatitude = -22.05,
        SouthLatitude = -34.85,
        WestLongitude = 16.24,
        EastLongitude = 33.04,
    };

    private static readonly JsonSerializerOptions JsonOptions = new()
    {
        PropertyNameCaseInsensitive = true,
    };

    public static async Task<int> RunAsync(string[] args)
    {
        if (args.Length > 1)
        {
            Console.Error.WriteLine(
                "Usage: dotnet run -- [<path-to-json-export>]");
            return 2;
        }

        try
        {
            var jsonPath = args.Length == 1
                ? args[0]
                : SelectJsonFileFromDownloads();
            if (jsonPath is null)
            {
                return 2;
            }

            var json = await File.ReadAllTextAsync(jsonPath);
            var dataset = JsonSerializer.Deserialize<TestDataset>(json, JsonOptions)
                ?? throw new InvalidDataException("The JSON document is empty.");
            ValidateDataset(dataset);

            var nodes = GenerateNodes();
            var hasMismatch = false;

            Console.WriteLine(
                "Point | Expected closest / second (km) | Calculated closest / second (km) | Result");
            Console.WriteLine(
                "------+---------------------------------+-----------------------------------+--------");

            foreach (var point in dataset.Points!)
            {
                var (closest, secondClosest) = FindNearestTwo(point, nodes);
                var matches =
                    closest.NodeId == point.ClosestNodeId &&
                    secondClosest.NodeId == point.SecondClosestNodeId;
                hasMismatch |= !matches;

                WriteResult(
                    point,
                    closest,
                    secondClosest,
                    matches);
            }

            return hasMismatch ? 1 : 0;
        }
        catch (Exception exception) when (
            exception is IOException or
            UnauthorizedAccessException or
            JsonException or
            InvalidDataException or
            ArgumentException)
        {
            Console.Error.WriteLine($"Unable to verify JSON export: {exception.Message}");
            return 2;
        }
    }

    private static string? SelectJsonFileFromDownloads()
    {
        var userProfile = Environment.GetFolderPath(
            Environment.SpecialFolder.UserProfile);
        var downloadsFolder = Path.Combine(userProfile, "Downloads");
        var jsonFiles = Directory.Exists(downloadsFolder)
            ? Directory.EnumerateFiles(downloadsFolder)
                .Where(path => string.Equals(
                    Path.GetExtension(path),
                    ".json",
                    StringComparison.OrdinalIgnoreCase))
                .OrderBy(Path.GetFileName, StringComparer.OrdinalIgnoreCase)
                .ThenBy(Path.GetFileName, StringComparer.Ordinal)
                .ToArray()
            : [];

        if (jsonFiles.Length == 0)
        {
            Console.Error.WriteLine(
                $"No .json files found in the Downloads folder: {downloadsFolder}");
            return null;
        }

        Console.WriteLine($"JSON files in {downloadsFolder}:");
        for (var index = 0; index < jsonFiles.Length; index++)
        {
            Console.WriteLine($"  {index + 1}. {Path.GetFileName(jsonFiles[index])}");
        }

        while (true)
        {
            Console.Write($"Select a file (1-{jsonFiles.Length}): ");
            var input = Console.ReadLine();
            if (input is null)
            {
                Console.Error.WriteLine("No file selection was provided.");
                return null;
            }

            if (int.TryParse(input, out var selection) &&
                selection >= 1 &&
                selection <= jsonFiles.Length)
            {
                return jsonFiles[selection - 1];
            }

            Console.WriteLine($"Enter a number from 1 to {jsonFiles.Length}.");
        }
    }

    private static void ValidateDataset(TestDataset dataset)
    {
        if (dataset.SchemaVersion != 1)
        {
            throw new InvalidDataException(
                $"Unsupported schema version: {dataset.SchemaVersion}.");
        }

        if (!string.Equals(
                dataset.AlgorithmVersion,
                AlgorithmVersion,
                StringComparison.Ordinal))
        {
            throw new InvalidDataException(
                $"Unsupported algorithm version: {dataset.AlgorithmVersion ?? "(missing)"}.");
        }

        if (dataset.Boundary is null || !SameBoundary(dataset.Boundary))
        {
            throw new InvalidDataException(
                "The dataset boundary does not match the canonical node grid.");
        }

        if (dataset.Grid is null ||
            dataset.Grid.SpacingKm != GridSpacingKm ||
            dataset.Grid.EarthRadiusKm != EarthRadiusKm)
        {
            throw new InvalidDataException(
                "The dataset grid parameters do not match the canonical node grid.");
        }

        if (dataset.Points is null || dataset.Points.Count != 5)
        {
            throw new InvalidDataException(
                "The dataset must contain exactly five points.");
        }

        for (var index = 0; index < dataset.Points.Count; index++)
        {
            var point = dataset.Points[index];
            if (point.PointNumber != index + 1)
            {
                throw new InvalidDataException(
                    "Point numbers must be the integers 1 through 5 in order.");
            }

            if (!double.IsFinite(point.Latitude) ||
                !double.IsFinite(point.Longitude) ||
                point.Latitude < CanonicalBoundary.SouthLatitude ||
                point.Latitude > CanonicalBoundary.NorthLatitude ||
                point.Longitude < CanonicalBoundary.WestLongitude ||
                point.Longitude > CanonicalBoundary.EastLongitude)
            {
                throw new InvalidDataException(
                    $"Point {point.PointNumber} has coordinates outside the canonical boundary.");
            }

            if (point.ClosestNodeId <= 0 ||
                point.SecondClosestNodeId <= 0 ||
                point.ClosestNodeId == point.SecondClosestNodeId ||
                !double.IsFinite(point.ClosestDistanceKm) ||
                !double.IsFinite(point.SecondClosestDistanceKm) ||
                point.ClosestDistanceKm < 0 ||
                point.SecondClosestDistanceKm < point.ClosestDistanceKm)
            {
                throw new InvalidDataException(
                    $"Point {point.PointNumber} has invalid expected node results.");
            }
        }
    }

    private static bool SameBoundary(Boundary boundary) =>
        boundary.NorthLatitude == CanonicalBoundary.NorthLatitude &&
        boundary.SouthLatitude == CanonicalBoundary.SouthLatitude &&
        boundary.WestLongitude == CanonicalBoundary.WestLongitude &&
        boundary.EastLongitude == CanonicalBoundary.EastLongitude;

    private static List<Node> GenerateNodes()
    {
        var latitudeStep = GridSpacingKm / 111;
        var longitudeStep =
            GridSpacingKm /
            (111 * Math.Cos(CanonicalBoundary.NorthLatitude * Math.PI / 180));
        var rowCount = (int)Math.Floor(
            (CanonicalBoundary.NorthLatitude - CanonicalBoundary.SouthLatitude) /
            latitudeStep) + 1;
        var columnCount = (int)Math.Floor(
            (CanonicalBoundary.EastLongitude - CanonicalBoundary.WestLongitude) /
            longitudeStep) + 1;
        var nodes = new List<Node>(rowCount * columnCount);

        for (var row = 0; row < rowCount; row++)
        {
            var latitude = CanonicalBoundary.NorthLatitude - row * latitudeStep;
            for (var column = 0; column < columnCount; column++)
            {
                var longitude = CanonicalBoundary.WestLongitude + column * longitudeStep;
                nodes.Add(new Node(
                    row * columnCount + column + 1,
                    latitude,
                    longitude));
            }
        }

        return nodes;
    }

    private static (NearestNode Closest, NearestNode SecondClosest) FindNearestTwo(
        TestPoint point,
        IReadOnlyList<Node> nodes)
    {
        NearestNode? closest = null;
        NearestNode? secondClosest = null;

        foreach (var node in nodes)
        {
            var candidate = new NearestNode(
                node.NodeId,
                HaversineDistanceKm(
                    point.Latitude,
                    point.Longitude,
                    node.Latitude,
                    node.Longitude));

            if (closest is null || ComesBefore(candidate, closest))
            {
                secondClosest = closest;
                closest = candidate;
            }
            else if (secondClosest is null || ComesBefore(candidate, secondClosest))
            {
                secondClosest = candidate;
            }
        }

        return closest is not null && secondClosest is not null
            ? (closest, secondClosest)
            : throw new InvalidDataException("The canonical grid has fewer than two nodes.");
    }

    private static bool ComesBefore(NearestNode left, NearestNode right) =>
        left.DistanceKm < right.DistanceKm ||
        (left.DistanceKm == right.DistanceKm && left.NodeId < right.NodeId);

    private static double HaversineDistanceKm(
        double latitude1,
        double longitude1,
        double latitude2,
        double longitude2)
    {
        static double ToRadians(double degrees) => degrees * Math.PI / 180;

        var latitude1Radians = ToRadians(latitude1);
        var latitude2Radians = ToRadians(latitude2);
        var latitudeDifference = ToRadians(latitude2 - latitude1);
        var longitudeDifference = ToRadians(longitude2 - longitude1);
        var sinLatitude = Math.Sin(latitudeDifference / 2);
        var sinLongitude = Math.Sin(longitudeDifference / 2);
        var a =
            sinLatitude * sinLatitude +
            Math.Cos(latitude1Radians) *
            Math.Cos(latitude2Radians) *
            sinLongitude *
            sinLongitude;
        var c = 2 * Math.Atan2(Math.Sqrt(a), Math.Sqrt(1 - a));
        return EarthRadiusKm * c;
    }

    private static void WriteResult(
        TestPoint point,
        NearestNode closest,
        NearestNode secondClosest,
        bool matches)
    {
        var color = matches ? ConsoleColor.Green : ConsoleColor.Red;
        var result = matches ? "MATCH" : "MISMATCH";

        if (!Console.IsOutputRedirected)
        {
            Console.ForegroundColor = color;
        }

        try
        {
            Console.WriteLine(
                $"{point.PointNumber,5} | " +
                $"{point.ClosestNodeId} ({point.ClosestDistanceKm:F3}) / " +
                $"{point.SecondClosestNodeId} ({point.SecondClosestDistanceKm:F3}) | " +
                $"{closest.NodeId} ({closest.DistanceKm:F3}) / " +
                $"{secondClosest.NodeId} ({secondClosest.DistanceKm:F3}) | " +
                result);
        }
        finally
        {
            if (!Console.IsOutputRedirected)
            {
                Console.ResetColor();
            }
        }
    }
}

internal sealed class TestDataset
{
    public int SchemaVersion { get; set; }
    public string? AlgorithmVersion { get; set; }
    public Boundary? Boundary { get; set; }
    public GridParameters? Grid { get; set; }
    public List<TestPoint>? Points { get; set; }
}

internal sealed class Boundary
{
    public double NorthLatitude { get; set; }
    public double SouthLatitude { get; set; }
    public double WestLongitude { get; set; }
    public double EastLongitude { get; set; }
}

internal sealed class GridParameters
{
    public double SpacingKm { get; set; }
    public double EarthRadiusKm { get; set; }
}

internal sealed class TestPoint
{
    public int PointNumber { get; set; }
    public double Latitude { get; set; }
    public double Longitude { get; set; }
    public int ClosestNodeId { get; set; }
    public double ClosestDistanceKm { get; set; }
    public int SecondClosestNodeId { get; set; }
    public double SecondClosestDistanceKm { get; set; }
}

internal sealed record Node(int NodeId, double Latitude, double Longitude);

internal sealed record NearestNode(int NodeId, double DistanceKm);
