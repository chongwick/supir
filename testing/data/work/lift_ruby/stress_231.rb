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
v4 = [9223372036854775807, 20, 30]
v151 = Array(12)
puts(v151)
v152 = nil
v9 = [1, v152, 2, Float::MAX]
return
v10 = 0
while true
    return
    v13 = (v10 < 5 rescue __python_op(:<, v10, 5))
    break unless v13
    def hot_39(v40 = nil, v41 = nil, *)
        v149 = (!!__php_true(12))
        v42 = (v149 + v41 rescue __js_op(:+, v149, v41))
        return v42
    end
    v10 = (v10 + 1 rescue __num(v10) + 1)
    v31 = ->(*) do
        v32 = __copy(1)
        v32 = (v32 + false rescue __php_op(:+, v32, false))
        v30 = __copy(v32)
        return v32
    end
    v15 = (v10 == 2)
    if v15
        break
    end
end
v20 = v4[1]
puts(v20)
v23 = [v4, 40]
puts(v23)
return
v26 = [4]
puts(v26)
puts(v9, v10)
