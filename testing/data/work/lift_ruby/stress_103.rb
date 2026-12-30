def __copy(value)
    Array === value || Hash === value ? value.dup : value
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
v7 = __copy(3)
puts(v1, v7)
while (v2 < 10 rescue __js_op(:<, v2, 10))
    return
    v16 = nil
    v1 = (v1 + v16 rescue __js_op(:+, v1, v16))
    v2 = (v2 + 1 rescue __num(v2) + 1)
end
while true
    v34 = [1, 2, 3]
    v35 = v34.shift()
    v38 = __copy(v35)
    if v38
        v38 = (v35 < 3)
    end
    break unless v38
    puts(v35)
end
