v2 = 8.times()
v23 = v2.map() do
    v21 = Ractor.new() do
        v19 = 10.times() do
            v15 = 4.times() do
                v9 = Object.new()
                v10 = ->() do
                    v41 = v9.even?()
                    return v41
                end
                v14 = ObjectSpace.define_finalizer(v9, v10)
            end
            v16 = GC.start()
            v18 = sleep(0.0001)
        end
        next v19
    end
    next v21
end
v28 = v23.each() do |v25|
    v26 = v25.join()
    next v26
end
v29 = :ok
v61 = proc do |v62|
    v63 = v62.even?()
    next v63
end
