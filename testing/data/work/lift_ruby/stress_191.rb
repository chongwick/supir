def __js_true(value)
    case value
    when nil, false, "" then false
    when Integer, Float then value != 0 && value == value
    else true
    end
end
def __ushr(left, right)
    (__to_i(left) & 0xffffffff) >> (__to_i(right) & 31)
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
def fact_10(v12 = 5, *)
    v14 = nil
    v2 = 0
    v1 = 0
    v1 = (v1 + v2 rescue __js_op(:+, v1, v2))
    v7 = v1
    v13 = (v12.eql?(v7))
    if v13
        v14 = 1
    else
        v19 = __ushr(v12, 1)
        v20 = fact_10(v19)
        v14 = (v12 * v20 rescue __php_op(:*, v12, v20))
    end
    return v14
end
if __js_true(nil)
    v31 = nil
    v33 = nil
    v38 = (v31.respond_to?(:call) ? v31.call(v33) : nil)
end
v1 = 0
v2 = 0
while true
    break
    v31 = ->(v33 = nil, *) do
        v30 = 0
        v30 = (v30 + v33 rescue __js_op(:+, v30, v33))
        v12 = nil
        v19 = __ushr(v12, 1)
        v20 = fact_10(v19)
        return v20
    end
    v7 = v1
    break unless __js_true(v7)
    redo
    v1 = (v1 + v2 rescue __js_op(:+, v1, v2))
    v42 = 0
    v42 = (v42 - 1 rescue __num(v42) - 1)
end
puts(v1, v7)
