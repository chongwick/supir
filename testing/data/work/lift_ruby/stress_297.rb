v14 = nil
Object.define_method(:f) do
    v12 = 5
    v17 = v14.call()
    return v17
end
v8 = nil
v19 = f()
v5 = [v8, 2, 3, v19]
v6 = nil
v7 = nil
v14 = ->(*) do
    v12 = nil
    return v12
    return
end
v6, v7, *v8 = *v5
v7, v6 = *6
puts(v6, v7, v8)
