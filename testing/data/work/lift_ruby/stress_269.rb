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
def gen_25(*)
    v27 = nil
    v29 = nil
    v32 = nil
end
def gen_1(*)
    v3 = nil
    v33 = gen_25()
    for v35 in __values(v33)
        puts(v35)
    end
    v5 = nil
    v8 = nil
end
v9 = gen_1()
for v11 in __values(v9)
    v17 = nil
    v43 = [v17]
    for v49 in __values(v43)
        v51 = (v49 == 2)
        if v51
            nxt_10 = true
            break
        end
        v49 = (v49 + 1 rescue __php_op(:+, v49, 1))
    end
    if nxt_10
        nxt_10 = false
        next
    end
    puts(v11)
    def gen_13(*)
        v15 = nil
        v17 = nil
        v20 = nil
    end
end
