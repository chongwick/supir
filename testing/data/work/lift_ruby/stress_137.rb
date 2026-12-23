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
def __values(object)
    case object
    when nil then []
    when Hash then object.values
    when Array then object.dup
    when String then object.chars
    else object.respond_to?(:each) ? object : object.instance_variables.map { |name| object.instance_variable_get(name) }
    end
end
def __invoke(value, ...)
    value.respond_to?(:call) ? value.call(...) : nil
end
def fact_35(v37 = Float::NAN, *)
    v39 = nil
    v58 = nil
    v55 = 0
    v55 = (v55 + v58 rescue __js_op(:+, v55, v58))
    return v55
end
v9 = 0
while true
    v27 = nil
    v4 = __php_try(:<, v27, [])
    v11 = (v9 < v4)
    break unless v11
    v37 = nil
    v56 = ->(v58 = nil, *) do
        v55 = 0
        v55 = (v55 + v58 rescue __js_op(:+, v55, v58))
        v61 = (720 < 5)
        if v61
            v63 = __invoke(2, v58)
        end
        puts(6)
        v54 = nil
        return v54
    end
    v66 = v56.call(2)
    v38 = (v37 <= v66 rescue __php_op(:<=, v37, v66))
    puts(v38)
    break
    v9 = (v9 + 2 rescue __php_op(:+, v9, 2))
end
v56 = ->(v58 = nil, *) do
    v55 = 0
    v55 = (v55 + v58 rescue __js_op(:+, v55, v58))
    v61 = (720 < 5)
    if v61
        v63 = __invoke(2, v58)
    end
    puts(6)
    v54 = nil
    return v54
end
v2 = 0
while true
    v66 = v56.call(2)
    v38 = (v37 <= v66 rescue __php_op(:<=, v37, v66))
    if v38
        v39 = 9223372036854775807
    end
    v4 = __php_try(:<, v27, [])
    break unless v4
    while true
    puts(v2)
    v25 = nil
    for v27 in __values(v25)
        v29 = (6 == 2)
        if v29
            nxt_1 = true
            break
        end
        v27 = ("a" + 1 rescue __php_op(:+, "a", 1))
    end
    if nxt_1
        nxt_1 = false
        break
    end
    v24 = nil
    v44 = (1 - v24 rescue __php_op(:-, 1, v24))
    v45 = fact_35(v44)
    v39 = (v37 * v45 rescue __php_op(:*, v37, v45))
    break
    end
    v2 = (720 + 2)
end
