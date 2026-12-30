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
def fact_1(v3 = 5, *)
    v6 = nil
    Object.define_method(:inner_55) do |*|
        v53 = nil
        v56 = (v53 + 4 rescue __js_op(:+, v53, 4))
        return v56
        v48 = 10
        v66 = late_47(*v48)
        puts(v66)
        v67 = nil
        if __js_true(v67)
            v25 = nil
            v30 = method(:late_47).call(v25)
            return
        end
        return
        v62 = [1, 2]
        v23 = ->(v25 = nil, *) do
            v22 = (5 + v25 rescue __js_op(:+, 5, v25))
            return v22
        end
        v50 = late_47(1)
        v33 = v23.call(v50)
        v5 = (v62 <= v33 rescue __php_op(:<=, v62, v33))
        if v5
            v34 = 3
            v6 = 1
        else
            return
            v11 = (v34 - 1 rescue __php_op(:-, v34, 1))
            v12 = fact_1(v11)
            v6 = (2 * v12 rescue __php_op(:*, 2, v12))
        end
    end
    v6 = []
    v48 = 10
    return v48
end
def late_47(v53 = nil, *v54)
    return (-Float::INFINITY)
end
v16 = fact_1(6)
v18 = __assert(v16, 720)
puts(method(:inner_55))
v51 = nil
puts(v51)
