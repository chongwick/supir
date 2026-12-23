v5 = [1, 2, 3, 4]
v6 = nil
v7 = nil
v8 = nil
v6, v7, *v8 = *v5
v7, v6 = *v5
puts(v6, v7, v8)
