def __js_true(value)
    case value
    when nil, false, "" then false
    when Integer, Float then value != 0 && value == value
    else true
    end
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
def __math(op, left, right)
    if %i[& | ^ << >>].include?(op)
        left = __to_i(left)
        right = __to_i(right)
        right &= 31 if op == :<< || op == :>>
    end
    left.public_send(op, right)
end
def __js_op(op, left, right)
    plain = [left, right].all? { |value| Numeric === value || value.nil? || value == true || value == false }
    return "#{left}#{right}" if op == :+ && !plain
    return false if %i[< <= > >=].include?(op) && (left.nil? || right.nil?)
    left = __num(left)
    right = __num(right)
    left = left.to_f if op == :/ || op == :% || op == :**
    __math(op, left, right)
rescue StandardError
    0
end
def __to_i(value)
    case value
    when true then 1
    when Float then value.finite? ? value.to_i : 0
    else value.respond_to?(:to_i) ? value.to_i : 0
    end
end
v1 = "b"
puts("a")
v6 = nil
puts("none")
v14 = nil
v19 = (v6 < v14 rescue __js_op(:<, v6, v14))
v22 = (v19 << v19 rescue __js_op(:<<, v19, v19))
sw_2 = case v1
when v22 then 0
when "b" then 1
else 2
end
while true
    if sw_2 <= 0
    end
    if sw_2 <= 1
        puts(2)
        break
        v17 = 0
        while true
            redo
            break unless __js_true(2)
            while true
            if __js_true(v22)
                break
            end
            v15 = 0
            v15 = (v15 << v1 rescue __js_op(:<<, v15, v1))
            break
            end
            (v14 = (v14 + 1 rescue __num(v14) + 1))
        end
    end
    if sw_2 <= 2
    end
    break
end
