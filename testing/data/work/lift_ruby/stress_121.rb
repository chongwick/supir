def __clone(value)
    value.dup
rescue StandardError
    value
end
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
v2 = nil
v1 = nil
class Point
end
v12 = nil
v3 = ->(*) do
    v4 = __copy(v1)
    v48 = nil
    v9 = nil
    v4 = (v9 + v48 rescue __php_op(:+, v9, v48))
    v2 = __copy(v4)
    return v4
end
v9 = v3.call()
puts(v9, "a", v2)
v10 = nil
v15 = (v12 * v10 rescue __js_op(:*, v12, v10))
v23 = 4.new()
v24 = __clone(v23)
v34 = "b"
v48 = v15
v24, v12, *v34 = *v15
puts(v48)
return
v1 = 1
def area(w:, h: 2)
    v12 = w
    v14 = h
    v23 = 4.new()
    return v23
    puts("none")
end
v2 = 2
sw_27 = 0
while true
    break
end
puts(v2)
