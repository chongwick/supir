v10 = Ractor.new() do
    while Ractor.receive()
        begin
            v5 = GC.compact()
        rescue NotImplementedError => v7
        end
    end
    v8 = :ok
    next v8
    v30 = GC.compact()
end
v22 = 500.times() do
    v13 = Object.new()
    v19 = 12.times() do |v16|
        v17 = "@i#{v16}"
        v18 = v13.instance_variable_set(v17, v16)
    end
    v21 = v10.send(v13, move: true)
end
v24 = v10.send(nil)
v25 = v10.value()
