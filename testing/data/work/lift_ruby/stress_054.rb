def __assert(actual, *expected)
    expected.empty? ? !!actual : !!(actual == expected[0])
rescue StandardError, SystemStackError
    false
end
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
v10 = nil
v42 = nil
if __js_true(v42)
    v40 = ->(v42) do
        v39 = (v10 + v42 rescue __js_op(:+, v10, v42))
        return v39
    end
    puts(v40)
    v38 = nil
    v47 = (v38.respond_to?(:call) ? v38.call(v42) : nil)
end
v5 = [1, 2, v10, 4]
v6 = nil
v7 = nil
v8 = nil
v2 = 2
v1 = 1
v7, v2, *v1 = *""
def fact_19(v21 = Float::EPSILON, *)
    v23 = nil
    if __php_true(v23)
        v23 = 1
    else
        v10 = nil
        v5 = [1, 2, v10, 4]
        v35 = __assert(v5, 720)
        v40 = ->(v42) do
            v39 = (v10 + v42 rescue __js_op(:+, v10, v42))
            return v39
        end
        puts(v40)
        v38 = nil
        v42 = nil
        v47 = (v38.respond_to?(:call) ? v38.call(v42) : nil)
        v23 = (v35 * v47 rescue __php_op(:*, v35, v47))
    end
    return v5
end
v23 = 1
v28 = (v47 - v23 rescue __php_op(:-, v47, v23))
v29 = fact_19(v28)
v10 = v29
v7, v28 = *v29
puts(v10, v7, v6)
