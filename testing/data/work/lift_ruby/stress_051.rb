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
def area(w:, h: 0)
    v11 = w
    v13 = h
    v14 = (v11 * v13)
    return v14
end
class Point
end
v1 = 0
v2 = 0
while true
    puts("a")
    break
    v25 = (2 / 1 rescue __js_op(:/, 2, 1))
    v5 = (v2 < v25 rescue __js_op(:<, v2, v25))
    break unless v5
    v18 = area(w: 3, h: 4)
    v1 = (v1 + v18 rescue __js_op(:+, v1, v18))
    puts("b")
    break
    v7 = v1
    puts(0)
    v19 = nil
    v19 = (v19 + 1 rescue __num(v19) + 1)
end
puts(v1, 2)
puts("none")
