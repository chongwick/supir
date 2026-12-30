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
def __values(object)
    case object
    when nil then []
    when Hash then object.values
    when Array then object.dup
    when String then object.chars
    else object.respond_to?(:each) ? object : object.instance_variables.map { |name| object.instance_variable_get(name) }
    end
end
v4 = [1, 2]
v7 = [(-0.0)]
v8 = { "a" => v4, "b" => v7 }
v21 = 3
v21 = 4
for v10 in __values(v4)
    v11 = nil
    v13 = nil
    v15 = (v13 == 2)
    if v15
        next
    end
    for v13 in __values(v11)
        v13 = (v13 + 1 rescue __php_op(:+, v13, 1))
    end
    puts(v10, v13)
    v23 = ((-0.0) > v13 rescue __php_op(:>, (-0.0), v13))
    if v23
        v21 = 2
        v26 = "only here"
    end
end
