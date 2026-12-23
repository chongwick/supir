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
def __js_or(left, right)
    __js_true(left) ? left : right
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
def __thrown(value)
    Exception === value || (Class === value && value <= Exception) ? value : SeqThrown.new(value)
end
v31 = nil
v1 = 0
v2 = ->(v4 = nil, *) do
    v1 = __js_or(v1, v4)
    return v1
    return
end
v7 = (v2 < 5 rescue __js_op(:<, v2, 5))
if v7
    v9 = (v2.respond_to?(:call) ? v2.call(v2) : nil)
end
v2 = nil
v12 = v2.call(2)
puts(v12)
while (v31 = 4)
    return
    begin
        v15 = 0
        v15 += 1
        v23 = (v15 < 3)
        if v23
            v26 = StandardError.new("again")
            raise(__thrown(v26))
            break
        end
        break
    rescue StandardError => v42
    end
    v32 = (0 == v31)
    if v32
        redo
    end
    v16 = 0
    v16 = (v16 + 1 rescue __num(v16) + 1)
end
puts(v9)
