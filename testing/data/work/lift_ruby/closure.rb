v1 = 1
v2 = ->(v3) do
    v1 = (v1 + v3)
    return "called"
end
v8 = v2.call(4)
puts(v8, v1)
