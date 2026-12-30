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
v22 = nil
while __js_true((v22 = 5))
    v1 = Float::EPSILON
    v1 = (v1 + 1 rescue __num(v1) + 1)
    v6 = 0
    while true
        while true
            v29 = 5
            v29 = (v29 - 1 rescue __js_op(:-, v29, 1))
            begin
                v22 = (v22 - 1 rescue __js_op(:-, v22, 1))
            end while (v6 == 6)
            v16 = (v22 > 3 rescue __js_op(:>, v22, 3))
            if v16
                brk_7 = true
                break
            end
            nxt_2 = true
            break
            v34 = (v29 > 0 rescue __js_op(:>, v29, 0))
            break unless v34
        end
        if brk_7
            brk_7 = false
            break
        end
        break if nxt_2
        v9 = (v6 < 4 rescue __js_op(:<, v6, 4))
        break unless v9
        v27 = (v1 > 0)
        if v27
            nxt_2 = true
            break
        end
        v31 = 1
        v31 += 1
    end
    if nxt_2
        nxt_2 = false
        next
    end
    v1 = (v1 + 1 rescue __num(v1) + 1)
end
v1 = Float::EPSILON
v16 = (v22 > 3 rescue __js_op(:>, v22, 3))
puts(v16, v6)
