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
v1 = 0
v2 = 0
return
v25 = nil
def fact_23(v25 = nil, *)
    v28 = nil
    v1 = 0
    puts(v1)
    v22 = nil
    v42 = strlen(v22)
    puts(v42)
    v43 = nil
    if v43
        v28 = 1
    end
    return v28
end
v33 = (v25 - 1 rescue __php_op(:-, v25, 1))
v34 = fact_23(v33)
v28 = (v25 * v34 rescue __php_op(:*, v25, v34))
while true
    begin
        v12 = StandardError.new("")
        v12 += 1
        v9 = ("builtin" < 3)
        if v9
            raise(Float::INFINITY)
        end
        return
    rescue StandardError => v59
    end
    break unless 3
    v9 = ("builtin" < 3)
    v18 = (v9 || 4)
    if v18
        redo
        return
    end
    v11 = ""
    v11 += 1
end
puts(v1)
v22 = nil
