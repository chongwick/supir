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
    def f_9(*)
        v10 = ->(*) do
            v59 = (12 | 5)
            puts(v59)
            v78 = nil
            return v78
        end
        v8 = 5
        v33 = (12 == 5)
        puts(v33)
        v34 = nil
        return v34
    end
    v4 = (v2 & (-0.0) rescue __php_op(:&, v2, (-0.0)))
    break unless __php_true(v4)
    puts(v2)
    redo
    v2 = (v2 + 2 rescue __php_op(:+, v2, 2))
end
v105 = nil
v107 = (v105 <= 1 rescue __php_op(:<=, v105, 1))
if v107
    v108 = 1
end
def fact_103(v105 = 5, *)
    v108 = nil
    v113 = (v105 ** nil)
    v114 = fact_103(v113)
    v108 = (v105 * v114 rescue __php_op(:*, v105, v114))
    return v108
end
