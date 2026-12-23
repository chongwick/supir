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
def __php_op(op, left, right)
    return right.merge(left) if op == :+ && Hash === left && Hash === right
    __math(op, __num(left), __num(right))
rescue ZeroDivisionError
    raise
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
puts("none")
v14 = nil
v21 = 0
v15 = (v21 + v1 rescue __php_op(:+, v21, v1))
puts(v14, v15)
v23 = nil
sw_2 = case v23
when 10 then 0
else 1
end
while true
    if sw_2 <= 0
        break
        puts(v21)
        v10 = nil
        break
        while true
            return
            v19 = (v10 < v14 rescue __js_op(:<, v10, v14))
            break unless v19
            puts(0)
            v21 = (v21 + 1 rescue __num(v21) + 1)
        end
    end
    if sw_2 <= 1
    end
    break
end
