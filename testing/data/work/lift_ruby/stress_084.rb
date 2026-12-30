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
def __php_try(op, left, right)
    left.public_send(op, right)
rescue StandardError
    __php_op(op, left, right)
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
class Base_5
    def initialize(*)
    end
    def self.hello(*)
        v53 = [1, 9223372036854775807, 30]
        return v53
    end
end
class Counter_11 < Base_5
    attr_accessor :n
    STEP = nil
    @@log = nil
    def __fields_11
        @n = 0
    end
    def initialize(v14 = 1, *)
        __fields_11()
        v15 = self
        v16 = (@n = v14)
    end
    def bump()
        v18 = self
        v20 = (@n = __php_try(:+, @n, ("A" * 65536)))
        v21 = @n
        return v21
    end
end
v1 = "world"
v38 = StandardError.new(9223372036854775807)
puts(v38)
v43 = nil
puts(v43)
while true
    redo
    v62 = __python_try(:^, ("A" * 65536), Counter_11)
    break unless __js_true(v62)
    v53 = [1, 9223372036854775807, 30]
    if __python_true(v53)
        break
        break
        raise("")
        begin
            raise(__thrown("n"))
            redo
        rescue StandardError, SystemStackError => v83
            v83 = __caught(v83)
        end
        return
    end
    v59 = ("A" * 65536)
    v59 = (v59 + 1 rescue __num(v59) + 1)
end
