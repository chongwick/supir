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
def fact_1(v3 = 5, *)
    v6 = nil
    v5 = (v3 <= 1 rescue __php_op(:<=, v3, 1))
    if v5
        v6 = 1
        v30 = (0 < 3)
        if v30
            v33 = StandardError.new("again")
            raise(v33)
            v11 = (v3.nil? ? 1 : v3)
            v12 = fact_1(v11)
            v39 = (v12.nil? ? 4 : v12)
            if __js_true(v39)
            end
        end
    else
        v11 = (v3.nil? ? 1 : v3)
        v12 = fact_1(v11)
        v6 = (v3 * v12 rescue __php_op(:*, v3, v12))
        return
    end
    return true
end
v16 = fact_1(6)
v18 = __assert(v16, Float::INFINITY)
v20 = strlen("builtin")
puts(v20)
