v4 = Ractor.new() do
    v2 = Ractor.receive()
    next v2
end
v7 = Array.new(10, 42)
v8 = v7.dup()
v9 = [v7]
v10 = v9.freeze()
v12 = v4.send(v10, move: true)
v13 = v4.value()
v15 = v13[0]
v16 = (v15 == v8)
if v16
    v36 = RuntimeError.new("unhandled exception")
    raise(v36)
else
    v53 = proc do
        v54 = :foo
        v55 = throw(v54)
        next v55
    end
end
