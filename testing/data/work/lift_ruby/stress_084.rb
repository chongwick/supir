def __assert(actual, *expected)
    expected.empty? ? !!actual : !!(actual == expected[0])
rescue StandardError, SystemStackError
    false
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
puts("b")
def fact_1(v3 = Float::NAN, *)
    v23 = nil
    v6 = nil
    v23 = ->(v25 = nil, *) do
        v16 = fact_1(1)
        v18 = __assert(v16, 720)
        v22 = (v18 + v25 rescue __js_op(:+, v18, v25))
        v28 = (v22 < 5 rescue __php_op(:<, v22, 5))
        if v28
            v30 = (v23.respond_to?(:call) ? v23.call(v25) : nil)
        end
        return v22
    end
    v33 = v23.call(2)
    v5 = ((-0.0) <= v33 rescue __php_op(:<=, (-0.0), v33))
    if v5
        v6 = 1
    else
        v11 = (v33 - 1 rescue __php_op(:-, v33, 1))
        v12 = fact_1(v11)
        v6 = (v3 * v12 rescue __php_op(:*, v3, v12))
    end
    return v6
    puts(v23)
end
v16 = fact_1(1)
v18 = __assert(v16, 720)
puts(2)
