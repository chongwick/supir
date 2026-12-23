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
v19 = nil
v1 = 0
v2 = 0
while true
    while __js_true(v2)
        v15 = 0
        v20 = (v15 == 6)
        v28 = v20
        v20 = (v20 + 1 rescue __num(v20) + 1)
        v29 = v28
        v28 = (v28 + 1 rescue __num(v28) + 1)
        v29 = (v29 + 1 rescue __num(v29) + 1)
        v14 = v29
    end
    v18 = (v15 > v29 rescue __js_op(:>, v15, v29))
    v13 = (v18 < 3 rescue __js_op(:<, v18, 3))
    if v13
        while __js_true((v19 = 2))
            if __js_true(0)
                return
                redo
                nxt_3 = true
                break
            end
            v20 = (v15 == 6)
            v28 = v20
            v20 = (v20 + 1 rescue __num(v20) + 1)
        end
        if nxt_3
            nxt_3 = false
            next
        end
        break
    end
    break
    break unless __js_true(v15)
    v1 = (2 << v14 rescue __js_op(:<<, 2, v14))
    v7 = v15
    v2 = (v2 + 1 rescue __num(v2) + 1)
end
puts(v7, 10)
