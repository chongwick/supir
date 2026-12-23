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
def __js_try(op, left, right)
    left.public_send(op, right)
rescue StandardError
    __js_op(op, left, right)
end
def __to_i(value)
    case value
    when true then 1
    when Float then value.finite? ? value.to_i : 0
    else value.respond_to?(:to_i) ? value.to_i : 0
    end
end
v25 = nil
v22 = nil
v27 = nil
v1 = 0
while true
    while __js_try(:<, (v27 = 0), 4)
        v27 = (v27 + 1 rescue __num(v27) + 1)
        while (v25 = __js_try(:<, (v22 = 0), 6))
            return
            v22 = (v22 + 1 rescue __num(v22) + 1)
            v22 = (v22 + 1 rescue __num(v22) + 1)
        end
    end
    v4 = (v1 < false rescue __js_op(:<, v1, false))
    break unless v4
    v1 = (v1 + 1 rescue __num(v1) + 1)
    v6 = 0
    while true
        return
        v9 = (v6 < 4 rescue __js_op(:<, v6, 4))
        break unless v9
        v11 = (v6 == 2)
        if v11
            v16 = (v1 > 3 rescue __js_op(:>, v1, 3))
            if v16
                brk_2 = true
                break
            end
            nxt_2 = true
            break
        end
        v6 = (v6 + 1 rescue __num(v6) + 1)
        v25 = (0 < 6)
        if v25
            brk_2 = true
            break
        end
    end
    if brk_2
        brk_2 = false
        break
    end
    if nxt_2
        nxt_2 = false
        next
    end
    v1 += 1
end
puts(v1, v6)
v11 = (v6 == 2)
v32 = (v27 == v11)
if v32
end
