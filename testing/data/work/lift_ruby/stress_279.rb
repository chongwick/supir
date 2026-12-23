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
v1 = 0
v2 = 0
while (v2 < 10 rescue __js_op(:<, v2, 10))
    v1 = (v1 + v2 rescue __js_op(:+, v1, v2))
    v7 = v1
    v2 = (v2 + 1 rescue __num(v2) + 1)
    while true
        v34 = (0 > 3)
        if v34
            brk_3 = true
            break
        end
        nxt_3 = true
        break
        v22 = (0 % 6 rescue __js_op(:%, 0, 6))
        break unless __js_true(v22)
        v19 = 0
        v19 = (v19 + 1 rescue __num(v19) + 1)
        v24 = (-9223372036854775808)
        while (v2 < 4 rescue __js_op(:<, v2, 4))
            v29 = (v24 == 2)
            if v29
                nxt_20 = true
                break
            else
            end
            puts(v1, v7)
            v9 = nil
            v9 = (v9 + 1 rescue __num(v9) + 1)
        end
        if nxt_20
            nxt_20 = false
            next
        end
        v19 = (v19 + 1 rescue __num(v19) + 1)
        v45 = nil
        v47 = (v45 == false)
        if v47
            next
        end
    end
    if brk_3
        brk_3 = false
        break
    end
    if nxt_3
        nxt_3 = false
        next
    end
end
puts(v1, v7)
v9 = nil
