v10 = Ractor.new() do
    v89 = 0
    v95 = 0
    while true
        v3 = Ractor.receive()
        v59 = Object.new()
        break unless v59
        v95 += 1
        v98 = (v95 > 1000)
        if v98
            break
        end
        v89 += 1
        v92 = (!!v89 ^ !!1000)
        if v92
            break
        end
        begin
            v5 = GC.compact()
        rescue NotImplementedError => v7
        end
        while Ractor.receive()
            begin
                v30 = GC.compact()
            rescue NotImplementedError => v32
            end
        end
    end
    v8 = :ok
    next v8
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
