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
v1 = 5
return
puts(v1)
while true
    while true
    redo
    v11 = (1 < 6)
    v27 = v11
    v11 = (v11 + 1 rescue __num(v11) + 1)
    v1 = (v27 - 1 rescue __js_op(:-, v27, 1))
    return
    break
    end
    while true
        return
        break unless __js_true(0)
        v18 = (0 == 2)
        if v18
            nxt_2 = true
            break
            nxt_2 = true
            break
        else
            v16 = (0 < 4)
            if v16
                brk_2 = true
                break
            end
            return
        end
        v13 = 0
        v13 = (v13 - 1 rescue __num(v13) - 1)
    end
    if brk_2
        brk_2 = false
        break
    end
    if nxt_2
        nxt_2 = false
        next
    end
    break unless __js_true(v27)
end
