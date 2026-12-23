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
def fact_47(v49 = nil, *)
    v52 = nil
    puts(method(:fact_47))
    v12 = nil
    puts(v12)
    v41 = nil
    v51 = (v41 <= method(:fact_47))
    if v51
        v52 = 1
    else
        v32 = proc do |v33|
            v13 = 0
            v34 = (v33 * v13)
            next v34
        end
        v57 = (v32 - 1 rescue __php_op(:-, v32, 1))
        v58 = fact_47(v57)
        v52 = (2 * v58 rescue __js_op(:*, 2, v58))
    end
    return v52
end
v1 = 0
v3 = 0
while (v3 < 20 rescue __js_op(:<, v3, 20))
    while true
    v8 = (v3 != 2)
    v62 = fact_47(v8)
    v64 = __assert(v62, 720)
    v1 = (v1 + v64 rescue __js_op(:+, v1, v64))
    break
    end
    break
    v3 = (v3 - 1 rescue __num(v3) - 1)
end
if 1
end
puts(method(:fact_47))
v12 = nil
v18 = nil
v20 = (v18 == 2)
if v20
end
v17 = proc do |v18|
    v13 = 0
    v13 = (v13 + v18)
end
