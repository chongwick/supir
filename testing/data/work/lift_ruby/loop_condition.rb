v4 = [1, 2, 3]
v5 = nil
while true
    v5 = v4.shift()
    v8 = v5
    if v8
        v8 = (v5 < 3)
    end
    break unless v8
    puts(v5)
end
