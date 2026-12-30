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
def __js_try(op, left, right)
    left.public_send(op, right)
rescue StandardError
    __js_op(op, left, right)
end
def __php_try(op, left, right)
    left.public_send(op, right)
rescue StandardError
    __php_op(op, left, right)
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
v2 = ->(v4 = nil, *) do
    while true
        v23 = 0
        v29 = v23
        v23 = (v23 + 1 rescue __num(v23) + 1)
        v16 = __php_try(:+, Float::EPSILON, v1)
        puts(v16)
        v21 = nil
        v33 = (v29 > v21 rescue __php_op(:>, v29, v21))
        if v33
            v31 = 2
            v36 = "only here"
        end
        v22 = Float::NAN
        v22 = (v22 + v4 rescue __js_op(:+, v22, v4))
        break unless __js_true(v22)
        v22 = (v22 + v4 rescue __js_op(:+, v22, v4))
        v28 = v22
        break
    end
    puts(v2, 2)
    v30 = nil
    if __js_true(v30)
        v9 = (v2.respond_to?(:call) ? v2.call(v28) : nil)
    end
    v31 = 3
    return
    v1 = __js_try(:+, Float::EPSILON, Float::EPSILON)
    return v1
end
v1 = 0
v2 = nil
v4 = nil
v12 = v2.call(v4)
puts(v12)
puts(v1)
v14 = nil
