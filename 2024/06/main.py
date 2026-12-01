import sys

sys.setrecursionlimit(10000)

with open("test.input", "r") as f:
    maze = f.read().splitlines()


def find_start(maze):
    for i in range(len(maze)):
        for j in range(len(maze[0])):
            if maze[i][j] == "^":
                return (i, j)


rotate_dir = {
    "^": (">", 1, 0),
    ">": ("v", 0, -1),
    "v": ("<", -1, 0),
    "<": ("^", 0, 1),
}

seen = set()


def walk(maze, x, y, wall, dir):
    while x >= 0 and x < len(maze[0]) and y >= 0 and y < len(maze):
        seen.add((x, y))
        curr = maze[x][y]
        if dir == "^" and curr != wall:
            return walk(maze, x - 1, y, wall, dir)
        elif dir == ">" and curr != wall:
            return walk(maze, x, y + 1, wall, dir)
        elif dir == "v" and curr != wall:
            return walk(maze, x + 1, y, wall, dir)
        elif dir == "<" and curr != wall:
            return walk(maze, x, y - 1, wall, dir)
        # rotate
        else:
            seen.remove((x, y))
            return walk(
                maze,
                x + rotate_dir[dir][1],
                y + rotate_dir[dir][2],
                wall,
                rotate_dir[dir][0],
            )


x, y = find_start(maze) or (0, 0)
walk(maze, x, y, "#", "^")
print(len(seen))
