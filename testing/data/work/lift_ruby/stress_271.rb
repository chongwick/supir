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
def __js_try(op, left, right)
    left.public_send(op, right)
rescue StandardError
    __js_op(op, left, right)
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
def fact_15(v17 = 5, *)
    v19 = nil
    v36 = nil
    v46 = v36.call(2)
    v18 = (v36 <= v46 rescue __php_op(:<=, v36, v46))
    return v18
end
v1 = 0
v2 = ->(v4 = nil, *) do
    v38 = nil
    v35 = 0
    v35 = (v35 ** v38 rescue __js_op(:**, v35, v38))
    v41 = (v35 >> v1 rescue __js_op(:>>, v35, v1))
    if __js_true(v41)
        v43 = (v1.respond_to?(:call) ? v1.call(v35) : nil)
        if __php_true(2)
            v17 = nil
            v24 = (v17 + 1)
            v25 = fact_15(v24)
            v19 = (v2 * v25 rescue __php_op(:*, v2, v25))
            v19 = 1
        end
    end
    v1 = __js_try(:+, method(:fact_15), v4)
    if __js_true(6)
        v9 = (v2.respond_to?(:call) ? v2.call(v4) : nil)
    end
    return v1
end
v2 = nil
v12 = v2.call(1)
puts(v12)
puts(v1)
