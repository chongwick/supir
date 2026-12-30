class SeqThrown < StandardError
    attr_reader :value
    def initialize(value)
        @value = value
        super("thrown value")
    end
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
def __thrown(value)
    Exception === value || (Class === value && value <= Exception) ? value : SeqThrown.new(value)
end
def __caught(error)
    SeqThrown === error ? error.value : error
end
v26 = nil
v23 = nil
v1 = 0
while true
    if __js_true(v1)
        break
        break
    end
    break unless 2
    begin
        v27 = v1
        v1 = (v1 + 1 rescue __num(v1) + 1)
        v27 += 1
    rescue StandardError => v15
        retry
    end
    if 4
        break
        v18 = (6 == 4)
        raise(v18)
    end
    v18 = (6 == 4)
    if v18
        redo
    end
    v49 = nil
    v49 += 1
    v28 = 0
    v9 = (v1 < v28)
    if v9
        next
        while __js_true((v26 = __js_try(:<<, "done", __js_try(:>, (v23 = 0), 4))))
            v27 = v1
            v1 = (v1 + 1 rescue __num(v1) + 1)
            while (v26 < v26 rescue __php_op(:<, v26, v26))
                v46 = StandardError.new(Float::EPSILON)
                v46 = (v46 + 1 rescue __num(v46) + 1)
                begin
                    raise(__thrown(v46))
                rescue StandardError, SystemStackError => v68
                    v68 = __caught(v68)
                end
            end
            v23 = (v23 + 1 rescue __num(v23) + 1)
        end
    end
end
v2 = 0
v38 = (0 > 4)
v26 = ("done" << v38 rescue __js_op(:<<, "done", v38))
puts(v26)
