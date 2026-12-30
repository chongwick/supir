def __js_true(value)
    case value
    when nil, false, "" then false
    when Integer, Float then value != 0 && value == value
    else true
    end
end
def f_16(*)
    v15 = 5
    v24 = 0
    puts(v24)
    v37 = nil
    v20 = (v37.respond_to?(:call) ? v37.call() : nil)
    return v20
end
v1 = "b"
v15 = 5
sw_2 = case v15
when "a" then 0
else 1
end
while true
    if sw_2 <= 0
        v25 = ->(v27 = nil, *) do
            v24 = 0
            v24 = (v24 + v27)
            if __js_true(5)
                puts(v24)
                v37 = nil
                v20 = (v37.respond_to?(:call) ? v37.call() : nil)
                v32 = (v20.respond_to?(:call) ? v20.call("b") : nil)
            end
            return "none"
        end
        puts(v25)
        break
    end
    if sw_2 <= 1
        v17 = ->(*) do
            return v1
        end
        break
        puts("none")
        v25 = ->(v27 = nil, *) do
            v24 = 0
            v24 = (v24 + v27)
            if __js_true(5)
                puts(v24)
                v37 = nil
                v20 = (v37.respond_to?(:call) ? v37.call() : nil)
                v32 = (v20.respond_to?(:call) ? v20.call("b") : nil)
            end
            return "none"
        end
        puts(method(:f_16))
    end
    break
end
