import fs from "node:fs";

const practiceInput = "./practice-input.txt";
const input = "./input.txt";

function readFile(file: string): [string[] | undefined, Error | undefined] {
    try {
        const data = fs
            .readFileSync(file, "utf8")
            .split("")
            .filter((x) => x !== "\n");
        return [data, undefined];
    } catch (e) {
        return [undefined, e as Error];
    }
}

const [data] = readFile(input);

const waypointCounts: Record<string, number> = {
    ro: 1,
    ry: 2,
    rg: 3,
    rb: 4,
    rv: 5,
    rr: 6,

    oy: 1,
    og: 2,
    ob: 3,
    ov: 4,
    or: 5,
    oo: 6,

    yg: 1,
    yb: 2,
    yv: 3,
    yr: 4,
    yo: 5,
    yy: 6,

    gb: 1,
    gv: 2,
    gr: 3,
    go: 4,
    gy: 5,
    gg: 6,

    bv: 1,
    br: 2,
    bo: 3,
    by: 4,
    bg: 5,
    bb: 6,

    vr: 1,
    vo: 2,
    vy: 3,
    vg: 4,
    vb: 5,
    vv: 6,
};

function count(data: string[]): number {
    let total = 0;
    for (let i = 0; i < data.length; i++) {
        let prev = data[i - 1];
        const current = data[i];

        if (!prev) {
            prev = "r";
        }

        const waypoint = prev + current;

        total += waypointCounts[waypoint];
    }

    return total;
}

function partOne(data: string[] | undefined): number {
    if (!data) {
        return 0;
    }

    return count(data);
}

function partTwo(data: string[] | undefined): number {
    if (!data) {
        return 0;
    }

    const priority: Record<string, number> = { r: 0, v: 1, b: 2, g: 3, y: 4, o: 5 };
    const rank = (c: string) => priority[c] ?? Infinity;

    const prioritySortedData = data.sort((a: string, b: string) => rank(a) - rank(b));

    return count(prioritySortedData);
}

console.log(partOne(data));
console.log(partTwo(data));
