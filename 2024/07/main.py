from operator import add, mul

with open("test.input", "r") as f:
    data = f.read().splitlines()

operations = [list(map(int, line.replace(":", "").split())) for line in data]

operators = [add, mul]


def solve(arr, ops):
    if len(arr) == 2:
        return arr[0] == arr[1]

    total, a, b, *rest = arr
    for op in ops:
        if solve([total, op(a, b)] + rest, ops):
            return total
    return 0


total = sum([solve(operation, ops=operators) for operation in operations])
print(total)
