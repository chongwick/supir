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
v2 = 0
while true
    next
    v28 = nil
    v8 = Float::MAX
    v29 = (v28 <= v8)
    v4 = (v29 < 6 rescue __php_op(:<, v29, 6))
    break unless v4
    puts(v2)
    v27 = proc do |v28|
        v12 = proc do |v13|
            if "zz"
                next 1
            end
            v8 = (v8 + "k")
        end
        next v29
    end
    v2 = (v2 + "__FILE__" rescue __php_op(:+, v2, "__FILE__"))
end
def twice()
    v23 = yield(1)
    v27 = proc do |v28|
        v12 = proc do |v13|
            if "zz"
                next 1
            end
            v8 = Float::MAX
            v8 = (v8 + "k")
        end
        v8 = Float::MAX
        v29 = (v28 <= v8)
        next v29
    end
    puts(v27)
    v32 = nil
    return v32
end
