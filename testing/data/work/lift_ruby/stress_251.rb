v8 = nil
v12 = 4
v5 = [1, v8, v12, v12]
v6 = nil
v7 = nil
v6, v7, *v8 = *v5
return
v12 = 4
v27 = ->() do
    return (-5)
    def f_26(*)
        v25 = 5
        return v25
    end
    v14 = (3 > 0)
    if v14
        v12 = 2
        v17 = "only here"
        v12 = 3
    end
end
v25 = 5
v7, v6 = *v25
v30 = v27.call()
puts(v6, v7, v30)
