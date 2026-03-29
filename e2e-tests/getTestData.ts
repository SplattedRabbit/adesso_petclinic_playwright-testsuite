import * as fs from "fs";
import * as path from "path";

/**
 * Loads and parses a JSON test data file.
 * @param fileName - The name of the JSON file (e.g. "owners.json")
 * @param dataDir  - Optional directory to look in (defaults to the "testdata" folder next to this file)
 */
export function getTestData<T=unknown>(
    fileName: string,
    dataDir?: string
): T {
    const resolvedDir =
        dataDir ?? path.join(__dirname, "testdata");
    const filePath = path.join(resolvedDir, fileName);

    if (!fs.existsSync(filePath)) {
        throw new Error(`Test data file not found: ${filePath}`);
    }

    const raw = fs.readFileSync(filePath, "utf-8");

    try {
        return JSON.parse(raw) as T;
    } catch (err) {
        throw new Error(`Failed to parse JSON from "${filePath}": ${err}`);
    }
}
