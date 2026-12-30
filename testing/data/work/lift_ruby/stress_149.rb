def __assert(actual, *expected)
    expected.empty? ? !!actual : !!(actual == expected[0])
rescue StandardError, SystemStackError
    false
end
def __copy(value)
    Array === value || Hash === value ? value.dup : value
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
def fact_1(v3 = (nil < 2 rescue __js_op(:<, nil, 2)), *)
    v36 = ->(*) do
        v37 = __copy(1)
        v37 = (v37 + "builtin")
        v23 = ->(v25 = nil, *) do
            v22 = (v25 + v25 rescue __js_op(:+, v25, v25))
            v57 = __copy(v37)
            return v57
        end
        v35 = v23
        v16 = fact_1(2)
        v18 = __assert(v16, 720)
        return v18
    end
    v6 = nil
    if __php_true(v6)
        v6 = 1
    else
        if 1
            v16 = fact_1(2)
            v47 = [1, 2, v16]
            v48 = v47.shift()
            v51 = (v48 < v6)
        end
        v11 = (v3 >= 1 rescue __php_op(:>=, v3, 1))
        v12 = fact_1(v11)
        v6 = ("now a string" * v12 rescue __php_op(:*, "now a string", v12))
    end
    return v6
end
while true
    v25 = nil
    v22 = (v25 + v25 rescue __js_op(:+, v25, v25))
    v35 = 2
    v28 = (v22 < v35 rescue __js_op(:<, v22, v35))
    if v28
        v23 = nil
        v30 = (v23.respond_to?(:call) ? v23.call(v25) : nil)
    end
    v16 = fact_1(2)
    v47 = [1, 2, v16]
    v48 = v47.shift()
    v51 = __copy(v48)
    break unless v51
    puts(v48)
end
v16 = fact_1(2)
v18 = __assert(v16, 720)
puts(4)
