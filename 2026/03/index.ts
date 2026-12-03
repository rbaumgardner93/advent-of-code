import fs from "node:fs";

type Grid = string[][];

const practiceInput = "./practice-input.txt";
const input = "./input.txt";

function parseFile(file: string): Grid | undefined {
    try {
        const data = fs
            .readFileSync(file, "utf8")
            .split("\n")
            .filter(Boolean)
            .map((x) => x.split(""));

        return data;
    } catch (e) {
        console.log(e);
    }
}

const squareGrid = parseFile(input);

function countSquares(grid: Grid | undefined): number {
    if (!grid) {
        return 0;
    }

    const width = grid[0].length;
    const height = grid.length;

    let count = 0;
    for (let row = 0; row < height; row++) {
        for (let col = 0; col < width; col++) {
            const maxSize = Math.min(height - row, width - col) - 1;

            for (let size = 1; size <= maxSize; size++) {
                if (
                    grid[row][col] === "#" &&
                    grid[row + size][col] === "#" &&
                    grid[row][col + size] === "#" &&
                    grid[row + size][col + size] === "#"
                ) {
                    count++;
                }
            }
        }
    }

    return count;
}

function countRotatedSquares(grid: Grid | undefined): number {
    if (!grid) {
        return 0;
    }

    const width = grid[0].length;
    const height = grid.length;
    const isHash = (row: number, col: number) => grid[row]?.[col] === "#";

    let count = 0;
    for (let row = 0; row < height; row++) {
        for (let col = 0; col < width; col++) {
            if (!isHash(row, col)) {
                continue;
            }

            for (let dRow = 1; dRow < height; dRow++) {
                for (let dCol = 0; dCol < width; dCol++) {
                    const turnRow = dCol;
                    const turnCol = -dRow;

                    if (
                        isHash(row + dRow, col + dCol) &&
                        isHash(row + dRow + turnRow, col + dCol + turnCol) &&
                        isHash(row + turnRow, col + turnCol)
                    ) {
                        count++;
                    }
                }
            }
        }
    }

    return count;
}

const dayOne = countSquares(squareGrid);
const dayTwo = dayOne + countRotatedSquares(squareGrid);

console.log({ dayOne, dayTwo });
