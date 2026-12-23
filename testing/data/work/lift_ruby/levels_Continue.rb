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
v2 = 0
while (v2 < 3 rescue __js_op(:<, v2, 3))
    while true
    v7 = 0
    while (v7 < 3 rescue __js_op(:<, v7, 3))
        while true
        v12 = (v7 == 1)
        if v12
            nxt_1 = true
            break
        end
        v15 = "#{v2} #{v7}"
        puts(v15)
        break
        end
        break if nxt_1
        (v7 = (v7 + 1 rescue __num(v7) + 1))
    end
    if nxt_1
        nxt_1 = false
        break
    end
    break
    end
    (v2 = (v2 + 1 rescue __num(v2) + 1))
end
v17 = "end #{v2} #{v7}"
puts(v17)
