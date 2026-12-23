v1 = ->(v2) do
    v4 = (v2 * 2)
    return v4
end
v8 = [1, 2]
v9 = v8.map(&v1)
puts(v9)
