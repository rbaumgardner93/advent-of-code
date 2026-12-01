import fs from "node:fs";

const practiceInput = "./practice-input.txt";
const input = "./input.txt";

function parseFile(file: string): [number[] | undefined, undefined] {
    try {
        const data: number[] = fs
            .readFileSync(file, "utf8")
            .split("\n")
            .filter((x) => Boolean(x))
            .map((x) => Number(x));

        return [data, undefined];
    } catch (e) {
        console.log(e);
        return [undefined, undefined];
    }
}

const [data] = parseFile(input);

function dayOne(ids: number[], k: number): [number, number] {
    const count: Record<number, number> = {};
    const freq: Array<Array<number>> = Array.from({ length: ids.length + 1 }, () => []);

    for (const id of ids) {
        if (!count[id]) {
            count[id] = 0;
        }

        count[id] += 1;
    }

    for (const [id, freqCount] of Object.entries(count)) {
        freq[freqCount].push(Number(id));
    }

    const mostCommon = [];
    for (let i = freq.length - 1; i >= 0; i--) {
        mostCommon.push(...freq[i]);
        if (mostCommon.length === k) {
            break;
        }
    }

    const leastCommon = [];
    for (let i = 0; i < freq.length; i++) {
        leastCommon.push(...freq[i]);
        if (leastCommon.length === k) {
            break;
        }
    }

    const mostCommonTotal = mostCommon.reduce((acc, curr) => acc * curr, 1);
    const leastCommonTotal = leastCommon.reduce((acc, curr) => acc * curr, 1);

    return [mostCommonTotal, leastCommonTotal];
}

const [partOne, partTwo] = dayOne(data ?? [], 3);

console.log({ partOne, partTwo });
