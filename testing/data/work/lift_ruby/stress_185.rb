def __copy(value)
    Array === value || Hash === value ? value.dup : value
end
def __js_true(value)
    case value
    when nil, false, "" then false
    when Integer, Float then value != 0 && value == value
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
def __invoke(value, ...)
    value.respond_to?(:call) ? value.call(...) : nil
end
v27 = nil
v12 = nil
v1 = ("A" * 65536)
while true
    v15 = 20.shift()
    v25 = 0
    v30 = (v25 % 2 rescue __js_op(:%, v25, 2))
    v18 = v30
    break unless v18
    puts(v15)
end
v2 = 2
v25 = 0
while (v27 = __js_try(:<, v25, (v12 = 2)))
    v23 = (v1.to_s + v2.to_s)
    v9 = __invoke(1)
    v28 = v9
    v9 = (v9 - 1 rescue __num(v9) - 1)
end
puts(v12, v27, v2)
v10 = nil
if __js_true(v2)
    if v10
        v18 = (v15 < v15 rescue __php_op(:<, v15, v15))
        v3 = ->(*) do
            v14 = [v2, 5, v18]
            v4 = __copy(v14)
            v4 = (v4 + 5 rescue __js_op(:+, v4, 5))
            v2 = __copy(5)
            return v28
        end
    end
end
