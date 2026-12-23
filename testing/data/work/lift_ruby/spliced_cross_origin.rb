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
v10 = 0
while (v10 < 6 rescue __js_op(:<, v10, 6))
    v10 = (v10 + 1 rescue __num(v10) + 1)
    v15 = 0
    while (v15 < 4 rescue __js_op(:<, v15, 4))
        v20 = (v15 == 2)
        if v20
            nxt_11 = true
            break
        else
            v25 = (v10 > 3 rescue __js_op(:>, v10, 3))
            if v25
                brk_11 = true
                break
            end
        end
        v15 = (v15 + 1 rescue __num(v15) + 1)
    end
    if brk_11
        brk_11 = false
        break
    end
    if nxt_11
        nxt_11 = false
        next
    end
    v10 = (v10 + 1 rescue __num(v10) + 1)
end
puts(v10, v15)
v2 = 0
while (v2 < 10 rescue __js_op(:<, v2, 10))
    v34 = (1..4)
    v43 = v34.each() do |v36|
        v38 = (v36 == 2)
        if v38
            next 0
        end
        v31 = 0
        v31 = (v31 + v36)
    end
    v1 = (v1 + v43 rescue __js_op(:+, v1, v43))
    v7 = v1
    v2 = (v2 + 1 rescue __num(v2) + 1)
end
puts(v1, v7)
