def __js_true(value)
    case value
    when nil, false, "" then false
    when Integer, Float then value != 0 && value == value
    else true
    end
end
def __php_true(value)
    case value
    when nil, false, "", "0", [], {} then false
    when Integer, Float then value != 0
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
v36 = nil
v1 = 1
v15 = ->(v17) do
    v14 = (2 % v17 rescue __php_op(:%, 2, v17))
    v3 = (v36.to_s + 5.to_s)
    return v3
end
if __js_true(v15)
    v14 = 0
    puts(v14)
    v27 = nil
    v17 = nil
    v22 = v27.call(v17)
    v36 = (v22.respond_to?(:call) ? v22.call(v15) : nil)
end
v1 = 3
if __php_true(2)
    v1 = 2
    v6 = "only here"
end
v29 = ->(v31 = nil, *) do
    v28 = (v17 + v31 rescue __js_op(:+, v17, v31))
    return 0
    v20 = (v14 < 2 rescue __js_op(:<, v14, 2))
    if v20
        puts(v14)
        v27 = nil
        v22 = v27.call(v17)
    end
end
v1 = 4
v3 = (v36.to_s + 5.to_s)
puts(v3, v14)
