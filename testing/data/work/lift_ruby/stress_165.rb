def __copy(value)
    Array === value || Hash === value ? value.dup : value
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
def __js_try(op, left, right)
    left.public_send(op, right)
rescue StandardError
    __js_op(op, left, right)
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
v1 = nil
v59 = proc do |v60|
    return
    if 6
        next 0
    end
    v12 = nil
    v4 = __copy(v1)
    v4 = (v4 + v12 rescue __php_op(:+, v4, v12))
    v55 = (v4 % v60 rescue __php_op(:%, v4, v60))
end
v1 = 1
v2 = 2
v3 = ->(*) do
    v4 = __copy(v1)
    v12 = nil
    v4 = (v4 + v12 rescue __php_op(:+, v4, v12))
    v2 = __copy(v4)
    return v4
    v12 = ->(*v14) do
        v49 = (0 > 3)
        if v49
            return
        end
        puts(0, 0)
        v54 = nil
        v11 = 0
        v11 = (v11 & v54 rescue __js_op(:&, v11, v54))
        v17 = __js_try(:<, 6, ("A" * 65536))
        if v17
            v55 = 0
            v19 = (v12.respond_to?(:call) ? v12.call(v55) : nil)
        end
        return v11
    end
end
v9 = v3.call()
v11 = 0
puts(v11)
v24 = nil
puts(v9, v24, v2)
