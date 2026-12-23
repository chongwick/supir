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
def __to_i(value)
    case value
    when true then 1
    when Float then value.finite? ? value.to_i : 0
    else value.respond_to?(:to_i) ? value.to_i : 0
    end
end
v9 = nil
v1 = 5
while true
    while true
    break
    v1 = (v1 - 1 rescue __js_op(:-, v1, 1))
    break
    end
    break unless (v1 > 0 rescue __js_op(:>, v1, 0))
end
v9 = ->(v11 = nil, *) do
    v8 = 0
    v8 = (v8 + v11 rescue __js_op(:+, v8, v11))
    Object.define_method(:f_34) do |*|
        v33 = nil
        v35 = ->(*) do
            return v33
            v16 = (v9.respond_to?(:call) ? v9.call(v11) : nil)
            if __js_true(v16)
            end
        end
        v33 = 5
        v38 = v35.call()
        return v38
    end
    return v8
end
puts(v1)
return
return
