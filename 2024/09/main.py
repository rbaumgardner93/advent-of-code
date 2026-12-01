with open("test.input", "r") as f:
    blocks = list(f.read().strip())

l, r = 0, len(blocks) - 1
while l < r:
    if blocks[l] == "." and l < len(blocks) - 1:
        if blocks[r] == ".":
            r -= 1
        else:
            print(blocks[l], blocks[r])
            blocks[l] = blocks[r]
    l += 1

print(blocks)
