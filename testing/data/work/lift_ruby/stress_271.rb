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
while __js_true(4)
    v5 = v1
    v1 = (v1 + 1 rescue __num(v1) + 1)
    next
    v6 = 0
    while true
        v35 = 4
        v9 = (v5 < v1 rescue __js_op(:<, v5, v1))
        break unless v9
        if __js_true(Float::NAN)
            v16 = (v1 > 3 rescue __js_op(:>, v1, 3))
            if v16
                brk_2 = true
                break
            end
            nxt_2 = true
            break
        else
        end
        v11 = (v6 == 2)
        v11 = (v11 + 1 rescue __num(v11) + 1)
    end
    if brk_2
        brk_2 = false
        break
    end
    if nxt_2
        nxt_2 = false
        next
    end
    v1 = (v1 + 1 rescue __num(v1) + 1)
end
puts(v1, v6)
