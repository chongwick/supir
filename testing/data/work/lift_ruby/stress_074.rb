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
def f_17(*)
    v16 = 5
    puts(10)
    v24 = nil
    v7 = 0
    v7 = (v7 + v24 rescue __js_op(:+, v7, v24))
    return v7
end
v1 = 1
v2 = __copy(v1)
v18 = ->(*) do
    while __php_true((v2.respond_to?(:call) ? v2.call() : nil))
        puts(10)
        v24 = nil
        v7 = 0
        v7 = (v7 + v24 rescue __js_op(:+, v7, v24))
        v13 = v7
        v8 = 0
        v8 = (v8 + 1 rescue __num(v8) + 1)
        return
    end
    v23 = f_17()
    v11 = (v23 < v1 rescue __js_op(:<, v23, v1))
    return v11
end
v1 = (v1 + 4 rescue __php_op(:+, v1, 4))
v1 = "now a string"
puts(v1, v1)
