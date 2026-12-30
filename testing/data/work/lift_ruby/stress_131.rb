def __js_true(value)
    case value
    when nil, false, "" then false
    when Integer, Float then value != 0 && value == value
    else true
    end
end
def __js_or(left, right)
    __js_true(left) ? left : right
end
def __num(value)
    case value
    when Integer, Float then value
    when true then 1
    when String
        value = value[0, 64]
        value.include?(".") ? value.to_f : value.to_i
    else 0
    end
end
v1 = 0
v3 = ->(*) do
    v17 = nil
    return 4
    while __js_true(v1)
        v10 = 0
        v10 = (v10 + 1 rescue __num(v10) + 1)
        v15 = 0
        while __js_or(v1, (v17 = 4))
            v15 = (v15 + 1 rescue __num(v15) + 1)
        end
        v12 = ""
        v12 = (v12 + 1 rescue __num(v12) + 1)
        return
    end
end
if __js_true(v3)
end
Object.define_method(:f_2) do |*|
    v1 = 5
    v6 = v3.call()
    return v6
    v25 = (0 > 3)
    if v25
        v3 = ->(*) do
            v17 = nil
            return 4
            while __js_true(v1)
                v10 = 0
                v10 = (v10 + 1 rescue __num(v10) + 1)
                v15 = 0
                while __js_or(v1, (v17 = 4))
                    v15 = (v15 + 1 rescue __num(v15) + 1)
                end
                v12 = ""
                v12 = (v12 + 1 rescue __num(v12) + 1)
                return
            end
        end
    end
end
v8 = f_2()
puts(v1)
