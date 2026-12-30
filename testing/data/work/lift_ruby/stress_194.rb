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
v21 = nil
v2 = nil
v56 = 0
while (v56 < nil rescue __js_op(:<, v56, nil))
    break
    v54 = 0
    v54 = (v54 + v56 rescue __js_op(:+, v54, v56))
    (v56 = (v56 + 1 rescue __num(v56) + 1))
end
v24 = nil
puts(v24)
v2 = 10
Object.define_method(:late_1) do |v7 = nil, *v8|
    Object.define_method(:inner_9) do |*|
        v61 = (v56 % v21 rescue __js_op(:%, v56, v21))
        if __js_true(v61)
        end
        v10 = (v7 + v2 rescue __js_op(:+, v7, v2))
        return v10
    end
    def fact_22(v24 = nil, *)
        v43 = nil
        v26 = nil
        v43 = ->(v45 = nil, *) do
            v42 = 0
            v42 = (v42 * v45 rescue __js_op(:*, v42, v45))
            v16 = [9223372036854775807, 2]
            v20 = late_1(*v16)
            puts(v20)
            v21 = nil
            v48 = (v21 < 5 rescue __js_op(:<, v21, 5))
            if v48
                v50 = (v43.respond_to?(:call) ? v43.call(v45) : nil)
                return
            end
            return v42
        end
        v53 = v43.call(2)
        v25 = (v24 < v53 rescue __php_op(:<, v24, v53))
        if v25
            v26 = 1
        else
            v32 = fact_22(method(:inner_9))
            v26 = (v24 * v32 rescue __php_op(:*, v24, v32))
        end
        return v26
    end
    v12 = inner_9()
    return v12
end
v16 = [9223372036854775807, 2]
puts(v16)
v20 = late_1(*v16)
puts(v20)
v21 = nil
