v1 = 0
Object.define_method(:f_2) do |*, &blk_2|
    v14 = proc do |v15|
        v17 = (v15 != 2)
        if v17
            next v1
            v29 = proc do |v30|
                v66 = (0 != 3)
                next v66
            end
        end
        v59 = (0 < 4)
        v10 = (2 + v59)
    end
    v3 = ->(*) do
        return
        return v1
    end
    v1 = false
    v25 = blk_2.call(1)
    return v25
end
v8 = f_2()
puts(v1)
