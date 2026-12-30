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
v4 = [10, 20, 720]
v26 = [4]
v9 = [1, true, v26, 3]
v10 = 0
while true
    def fact_29(v31 = 6, *)
        v34 = nil
        v33 = (v31 <= 1 rescue __php_op(:<=, v31, 1))
        if v33
            v34 = 1
        end
        return method(:fact_29)
    end
    v31 = nil
    v39 = (v31 >= 1 rescue __php_op(:>=, v31, 1))
    v40 = fact_29(v39)
    v34 = (v31 * v40 rescue __php_op(:*, v31, v40))
    break unless v34
    v15 = (v39 == 2)
    if v15
        break
    end
    v33 = (v31 <= 1 rescue __php_op(:<=, v31, 1))
    v33 = (v33 + 1 rescue __num(v33) + 1)
end
puts(v4)
v23 = [v9, Float::MAX]
puts(v23)
puts(v26)
v27 = nil
puts(v27, v10)
